import { useState } from "react";

export default function BookFilters({ onFilter, showMyBooks }) {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [condition, setCondition] = useState("");
  const [exchange, setExchange] = useState(false);
  const [onlyMine, setOnlyMine] = useState(false);

  function applyFilters() {
    onFilter({ query, genre, condition, exchange, onlyMine });
  }

  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Поиск по названию или автору"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <select value={genre} onChange={(e) => setGenre(e.target.value)}>
        <option value="">Жанр</option>
        <option value="Фантастика">Фантастика</option>
        <option value="Роман">Роман</option>
        <option value="Детектив">Детектив</option>
        <option value="Другой">Другой</option>
      </select>

      <select value={condition} onChange={(e) => setCondition(e.target.value)}>
        <option value="">Состояние</option>
        <option value="new">Новая</option>
        <option value="used">Б/У</option>
      </select>

      <label>
        <input
          type="checkbox"
          checked={exchange}
          onChange={(e) => setExchange(e.target.checked)}
        />
        Только обмен
      </label>

      {showMyBooks && (
        <label>
          <input
            type="checkbox"
            checked={onlyMine}
            onChange={(e) => setOnlyMine(e.target.checked)}
          />
          Мои книги
        </label>
      )}

      <button onClick={applyFilters}>Применить</button>
    </div>
  );
}
