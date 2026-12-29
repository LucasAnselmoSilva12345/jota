import { useAuthStore } from "@/store/auth.store";
import type { News } from "@/types/news";
import { fireEvent, render, screen } from "@testing-library/react";
import { NewsCard } from "../NewsCard";

const news: News = {
  id: "1",
  title: "Notícia de Teste",
  content: "Conteúdo da notícia de teste",
  category: "Tecnologia e inovação no setor público",
  photo: "https://picsum.photos/200",
  createdAt: "2025-01-01T12:00:00.000Z",
};

beforeEach(() => {
  useAuthStore.setState({ token: null, favorites: [], hydrated: true });
});

describe("NewsCard", () => {
  it("renderiza título como link para a notícia", () => {
    render(<NewsCard news={news} />);

    const heading = screen.getByRole("heading", { name: news.title });
    expect(heading).toBeInTheDocument();
    expect(screen.getByRole("link", { name: news.title })).toHaveAttribute(
      "href",
      `/noticia/${news.id}`
    );
  });

  it("mostra chapéu curto e data formatada", () => {
    render(<NewsCard news={news} />);

    expect(screen.getByText("Tecnologia e")).toBeInTheDocument();
    expect(screen.getByText("1 de jan. de 2025")).toHaveAttribute(
      "dateTime",
      news.createdAt
    );
  });

  it("não mostra o botão de favoritar para usuário deslogado", () => {
    render(<NewsCard news={news} />);

    expect(screen.queryByRole("button", { name: /favoritar/i })).toBeNull();
  });

  it("alterna favorito para usuário logado", () => {
    useAuthStore.setState({ token: "fake" });
    render(<NewsCard news={news} />);

    const button = screen.getByRole("button", { name: /favoritar/i });
    expect(button).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(button);

    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(useAuthStore.getState().favorites).toEqual([news.id]);
  });
});
