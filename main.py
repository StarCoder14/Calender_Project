# main.py
# 중요: 이 스크립트는 서버 실행용으로만 사용
# 기능 수정은 routes.py나 database.py
from flask import Flask
from routes import register_routes

app = Flask(__name__)

# 기능 스크립트 연결
register_routes(app)

if __name__ == '__main__':
    # 디버그 모드로 서버 실행 (포트 5000)
    app.run(debug=True, port=5000)