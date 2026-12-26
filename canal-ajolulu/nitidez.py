#!/usr/bin/env python3
"""Amplia x4 una pose recortada con Real-ESRGAN (ONNX) y le pone borde blanco de calcomania.
Uso: nitidez.py model.onnx ENTRADA.png SALIDA.png"""
import sys
import numpy as np, onnxruntime as ort
from PIL import Image
from scipy import ndimage as nd
m, ent, sal = sys.argv[1:4]
o = ort.SessionOptions(); o.intra_op_num_threads = 2
s = ort.InferenceSession(m, o, providers=["CPUExecutionProvider"]); q = s.get_inputs()[0]
im = Image.open(ent); B = 12
rgb = np.pad(np.asarray(im.convert("RGB")), ((B, B), (B, B), (0, 0)), constant_values=255); al = np.pad(np.asarray(im)[..., 3], B)
# el modelo recibe cuadros de 128 px: se solapan 16 y se descarta el borde de cada uno
T, G = 128, 16; H, A = rgb.shape[:2]; paso = T - 2 * G
g = np.pad(rgb, ((G, T), (G, T), (0, 0)), constant_values=255).astype(np.float32).transpose(2, 0, 1) / 255
k = 4; y = np.zeros((H * k + T * k, A * k + T * k, 3), np.float32)
for i in range(0, H, paso):
    for j in range(0, A, paso):
        x = g[None, :, i:i + T, j:j + T]
        z = s.run(None, {q.name: x.astype(np.float16) if "16" in q.type else x})[0][0].transpose(1, 2, 0)
        y[i * k:(i + paso) * k, j * k:(j + paso) * k] = z[G * k:-G * k, G * k:-G * k]
y = np.clip(y[:H * k, :A * k], 0, 1) * 255
a = nd.gaussian_filter(nd.zoom(al.astype(float) / 255, k, order=1), k * .45); a = np.clip((a - .5) * 3 + .5, 0, 1)
r = 4.2 * k; d = nd.distance_transform_edt(a < .5); borde = np.clip(r - d, 0, 1)      # borde blanco
rgbf = y * a[..., None] + 255 * (1 - a[..., None])
Image.fromarray(np.dstack([rgbf, np.maximum(a, borde) * 255]).astype("uint8")).save(sal)
print(sal.split("/")[-1], k, y.shape)
