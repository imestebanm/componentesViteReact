from flask import Flask, render_template_string
import requests

app = Flask(__name__)

URLS = [
    "https://www.google.com",
    "https://www.github.com",
    "https://www.thispagedoesnotexist12345.com"
]

def check_url(url):
    try:
        response = requests.get(url, timeout=5)
        return {
            "url": url,
            "status": "Online 🟢" if response.ok else "Offline 🔴",
            "code": response.status_code,
            "error": None
        }
    except requests.RequestException as e:
        return {
            "url": url,
            "status": "Offline 🔴",
            "code": None,
            "error": str(e)
        }

@app.route('/')
def index():
    results = [check_url(url) for url in URLS]
    return render_template_string("""
    <!DOCTYPE html>
    <html>
    <head>
        <title>Status Checker</title>
    </head>
    <body>
        <h3>Status Checker</h3>
        <table border="1" cellpadding="5">
            <tr>
                <th>URL</th>
                <th>Status</th>
                <th>HTTP Code</th>
                <th>Error</th>
            </tr>
            {% for r in results %}
            <tr>
                <td>{{ r.url }}</td>
                <td>{{ r.status }}</td>
                <td>{{ r.code or '-' }}</td>
                <td style="color:red;">{{ r.error or '' }}</td>
            </tr>
            {% endfor %}
        </table>
    </body>
    </html>
    """, results=results)

if __name__ == '__main__':
    app.run(debug=True)