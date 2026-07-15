from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def home():
    result = []

    for i in range(1, 31):
        if i % 3 == 0 and i % 5 == 0:
            result.append({
                "number": i,
                "text": "FizzBuzz",
                "class": "fizzbuzz"
            })
        elif i % 3 == 0:
            result.append({
                "number": i,
                "text": "Fizz",
                "class": "fizz"
            })
        elif i % 5 == 0:
            result.append({
                "number": i,
                "text": "Buzz",
                "class": "buzz"
            })
        else:
            result.append({
                "number": i,
                "text": str(i),
                "class": "number"
            })

    return render_template("index.html", results=result)


if __name__ == "__main__":
    app.run(debug=True)