from flask import  Flask

def create_app():
    app = Flask(__name__)

    @app.route("/")
    def home():
        return "Personal Hub esta funcionado"

    
    return app  