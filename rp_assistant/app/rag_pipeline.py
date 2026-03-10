from langchain_community.vectorstores import FAISS
from langchain_community.llms import Ollama # updated class
from langchain_ollama import OllamaLLM
from langchain_huggingface import HuggingFaceEmbeddings

from .pdf_utils import load_and_split_pdf

vector_store = None
chat_history = []


def process_pdf(file_path):

    global vector_store

    docs = load_and_split_pdf(file_path)

    embeddings = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2"
    )

    vector_store = FAISS.from_documents(docs, embeddings)


def query_paper(question):

    global vector_store
    global chat_history

    if vector_store is None:
       return "Please upload and process a PDF first."

    retriever = vector_store.as_retriever(search_kwargs={"k": 4})

    docs = retriever.invoke(question)

    context = "\n".join([doc.page_content for doc in docs])

    llm = OllamaLLM(
    model="llama3",
    base_url="http://host.docker.internal:11434"  # <--- THIS IS KEY
    )

    prompt = f"""
You are a research assistant.

Answer the question based on the context below.

Context:
{context}

Previous conversation:
{chat_history}

Question:
{question}

Answer:
"""

    answer = llm.invoke(prompt)

    chat_history.append((question, answer))

    return answer