import json
import urllib.request

BASE = "http://localhost:8000"

def post_json(url, data):
    req = urllib.request.Request(
        url, data=json.dumps(data).encode("utf-8"), headers={"Content-Type": "application/json"}
    )
    try:
        with urllib.request.urlopen(req) as resp:
            return resp.status, resp.read().decode("utf-8")
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8")

def main():
    email = "authtest_user3@example.com"
    password = "Passw0rd!"
    status, body = post_json(
        f"{BASE}/api/auth/signup/",
        {"name": "Test User", "phone": "1234567890", "email": email, "password": password},
    )
    print("signup:", status, body)
    status, body = post_json(
        f"{BASE}/api/auth/token/",
        {"username": email, "password": password},
    )
    print("token:", status, body)

if __name__ == "__main__":
    main()
