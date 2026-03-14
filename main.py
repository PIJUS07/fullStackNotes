import os
from dotenv import load_dotenv
from website import create_app

load_dotenv()

app = create_app()

if __name__ == "__main__":
    debug = os.getenv('FLASK_ENV') == 'development'
    app.run(debug=debug, host='0.0.0.0', port=int(os.getenv('PORT', 5000)))