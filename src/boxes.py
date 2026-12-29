import json,re

def quote(text):
    """Translate JSON Unicode escapes to Wolfram's four-digit hexadecimal form."""
    return re.sub(r'\\u([0-9a-f]{4})', r'\\:\1', json.dumps(text, ensure_ascii=True))


def row(tokens):
    return tokens[0] if len(tokens) == 1 else "RowBox[{" + ",".join(tokens) + "}]"


def boxes(code):
    """Handle the token and bracket syntax of these cells, not arbitrary notebooks."""
    tokens = re.findall(r'[A-Za-z][a-zA-Z0-9]*|[0-9]+(?:\.[0-9]+)?|<=|>=|!=|:=|==|->|/\.|&&|\|\||"[^"]*"|[^\s]', code)
    if "".join(tokens).replace(" ","") != "".join(code.split()):
        raise ValueError("An unsupported code token was encountered")
    stack = [[]]
    pairs = {"[": "]", "{": "}", "(": ")"}
    for token in tokens:
        if token in pairs:
            stack.append([quote(token)])
        elif token in pairs.values():
            inner = stack.pop()
            if not stack or token != pairs[json.loads(inner[0])]:
                raise ValueError("Mismatched delimiter in a Wolfram example")
            items = inner[:1] + ([row(inner[1:])] if len(inner) > 1 else []) + [quote(token)]
            # Put a function name and its argument list in the same RowBox.
            if token == "]" and stack[-1] and re.match('"[A-Za-z]', stack[-1][-1]):
                items.insert(0, stack[-1].pop())
            stack[-1].append(row(items))
        else:
            stack[-1].append(quote(token))
    if len(stack) != 1:
        raise ValueError("Unclosed bracket")
    return row(stack[0])


def text(value, style="Text"):
    return f'Cell[{quote(value)}, "{style}"]'


def wl_cell(code):
    return 'Cell[BoxData[' + boxes(code) + '], "Input"]'

