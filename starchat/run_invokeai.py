import requests

api_url = "http://127.0.0.1:9090/api/v1/txt2img"

payload = {
    "prompt": "komi smiling, classroom, blush, bangs, medium light, masterpiece",
    "model": "waiNSFWIllustrious_v110",  # Adjust to your model name used in the UI
    "lora": ["Shouko_Komi_Komi_Cant_Communicate"],  # If supported
    "steps": 50,
    "cfg_scale": 7.5,
    "width": 256,
    "height": 256
}

response = requests.post(api_url, json=payload)

if response.status_code == 200:
    print("Generation started!")
    print(response.json())
else:
    print(f"Error calling API: {response.status_code} {response.text}")
