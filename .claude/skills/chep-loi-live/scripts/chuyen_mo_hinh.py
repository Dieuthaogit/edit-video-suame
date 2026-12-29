"""Tai Whisper large-v3-turbo va chuyen sang ctranslate2 int8 (chay mot lan)."""
import argparse, hashlib, os, subprocess, sys, urllib.request

SHA = "aff26ae408abcba5fbf8813c21e62b0941638c5f6eebfb145be0c9839262a19a"
URL = f"https://openaipublic.azureedge.net/main/whisper/models/{SHA}/large-v3-turbo.pt"
DOI_TEN = [("blocks", "layers"), ("mlp.0", "fc1"), ("mlp.2", "fc2"), ("mlp_ln", "final_layer_norm"),
    (".cross_attn.query", ".encoder_attn.q_proj"), (".cross_attn.key", ".encoder_attn.k_proj"),
    (".cross_attn.value", ".encoder_attn.v_proj"), (".cross_attn_ln", ".encoder_attn_layer_norm"),
    (".cross_attn.out", ".encoder_attn.out_proj"), (".attn.query", ".self_attn.q_proj"),
    (".attn.key", ".self_attn.k_proj"), (".attn.value", ".self_attn.v_proj"),
    (".attn_ln", ".self_attn_layer_norm"), (".attn.out", ".self_attn.out_proj"),
    ("decoder.ln.", "decoder.layer_norm."), ("encoder.ln_post.", "encoder.layer_norm."),
    ("token_embedding", "embed_tokens"), ("positional_embedding", "embed_positions.weight")]

ap = argparse.ArgumentParser()
ap.add_argument("--thu-muc", default="mo-hinh")
a = ap.parse_args()
os.makedirs(a.thu_muc, exist_ok=True)
pt, hf, ct2 = (os.path.join(a.thu_muc, x) for x in ("large-v3-turbo.pt", "hf", "ct2"))
if all(os.path.exists(os.path.join(ct2, x)) for x in ("model.bin", "tokenizer.json", "preprocessor_config.json")):
    sys.exit(f"Da co san: {ct2}")
if not os.path.exists(pt):
    urllib.request.urlretrieve(URL, pt + ".tam")
    os.replace(pt + ".tam", pt)
h = hashlib.sha256()
with open(pt, "rb") as f:
    for k in iter(lambda: f.read(1 << 22), b""):
        h.update(k)
if h.hexdigest() != SHA:
    sys.exit("Tep mo hinh tai ve bi hong, xoa di roi chay lai: " + pt)

import torch
from transformers import WhisperConfig, WhisperForConditionalGeneration
ck = torch.load(pt, map_location="cpu", weights_only=True)
d, sd = ck["dims"], {}
for k, v in ck["model_state_dict"].items():
    for x, y in DOI_TEN:
        k = k.replace(x, y)
    sd[k] = v.float()
m = WhisperForConditionalGeneration(WhisperConfig(
    vocab_size=d["n_vocab"], num_mel_bins=d["n_mels"], d_model=d["n_audio_state"],
    encoder_ffn_dim=4 * d["n_audio_state"], decoder_ffn_dim=4 * d["n_text_state"],
    max_target_positions=d["n_text_ctx"], max_source_positions=d["n_audio_ctx"],
    encoder_layers=d["n_audio_layer"], encoder_attention_heads=d["n_audio_head"],
    decoder_layers=d["n_text_layer"], decoder_attention_heads=d["n_text_head"]))
r = m.model.load_state_dict(sd, strict=False)
assert not r.unexpected_keys, r
m.tie_weights()
m.save_pretrained(hf)
# Bo tach tu va cau hinh am thanh di kem mo hinh; thieu 2 tep nay faster-whisper se hieu nham la mo hinh tieng Anh
KEM = ["tokenizer.json", "preprocessor_config.json"]
for ten in KEM + ["tokenizer_config.json", "vocab.json", "merges.txt", "added_tokens.json", "special_tokens_map.json", "normalizer.json"]:
    urllib.request.urlretrieve(f"https://huggingface.co/openai/whisper-large-v3-turbo/resolve/main/{ten}", os.path.join(hf, ten))
subprocess.run([os.path.join(os.path.dirname(sys.executable), "ct2-transformers-converter"),
                "--model", hf, "--output_dir", ct2, "--quantization", "int8", "--copy_files", *KEM, "--force"], check=True)
print("Xong:", ct2)
