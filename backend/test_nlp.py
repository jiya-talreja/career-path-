import spacy

nlp = spacy.load("en_core_web_sm")

text = "I like structured learning but I enjoy building things on my own"

doc = nlp(text)

for token in doc:
    print(token.text, token.pos_, token.dep_)
def extract_chunks(text):
    doc = nlp(text)

    chunks = [chunk.text.lower() for chunk in doc.noun_chunks]
    return chunks

print(extract_chunks(text))
def extract_verbs(text):
    doc = nlp(text)

    verbs = [token.lemma_ for token in doc if token.pos_ == "VERB"]
    return verbs

print(extract_verbs(text))
def spacy_extract(text):
    doc = nlp(text.lower())

    data = {
        "chunks": [],
        "verbs": [],
        "negations": []
    }

    # noun phrases
    for chunk in doc.noun_chunks:
        data["chunks"].append(chunk.text)

    # verbs
    for token in doc:
        if token.pos_ == "VERB":
            data["verbs"].append(token.lemma_)

    # negation detection
    for token in doc:
        if token.dep_ == "neg":
            data["negations"].append(token.head.text)

    return data
TRAIT_GROUPS = {
    "structured_learning": [
        "structured learning",
        "step by step",
        "guidance",
        "roadmap",
        "clear instructions"
    ],

    "independent_learning": [
        "on my own",
        "experiment",
        "figure out",
        "self learning"
    ],

    "creativity_drive": [
        "content",
        "video",
        "story",
        "design",
        "create"
    ],

    "logical_thinking": [
        "coding",
        "math",
        "logic",
        "problem solving"
    ],

    "low_patience": [
        "get bored",
        "long time",
        "wait",
        "slow results"
    ]
}
def categorize_traits(spacy_output):
    traits = set()

    text_pool = " ".join(spacy_output["chunks"]).lower()

    for trait, keywords in TRAIT_GROUPS.items():
        for kw in keywords:
            if kw in text_pool:
                traits.add(trait)

    return list(traits)
def process_user_answer(text):
    # Step 1: NLP extraction
    spacy_output = spacy_extract(text)

    print("SPACY OUTPUT:", spacy_output)

    # Step 2: categorisation
    traits = categorize_traits(spacy_output)

    print("TRAITS:", traits)

    return {
        "raw_nlp": spacy_output,
        "traits": traits
    }
answer = "I like structured learning but I enjoy building things on my own"

result = process_user_answer(answer)