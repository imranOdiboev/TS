# Markdown Enhancer – Test File

# Heading 1 (синий + подчёркивание)

## Heading 2

### Heading 3

Обычный абзац с [ссылкой](https://code.visualstudio.com).

---

## Блоки кода (с тенью и анимацией при наведении)

```javascript
const greet = (name) => `Hello, ${name}!`;
console.log(greet("World"));
```

```python
def fibonacci(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
```

---

## Цитата (blockquote)

> Это пример цитаты с левой бордюрной полосой и светло-серым фоном.

---

## Задача 2 – Alert блок

:::alert
⚠️ Это важное предупреждение! Проверьте данные перед отправкой.
:::

:::alert warning
Это алерт с вариантом **warning** (жёлтый).
:::

:::alert info
Это алерт с вариантом **info** (синий).
:::

:::alert success
Это алерт с вариантом **success** (зелёный).
:::

---

## Задача 2 – Spoiler блок (скрываемый контент)

???spoiler "Нажми, чтобы увидеть скрытый контент"
Вот скрытый контент! Он появляется с анимацией **fadeIn** при раскрытии.

Здесь может быть:
- Дополнительные объяснения
- Примеры кода
- Любой другой контент
???

???spoiler "Ещё один спойлер"
Второй спойлер работает независимо от первого.
???

---

## Задача 4 – Emoji

Поддерживаемые эмодзи: :fire: :rocket: :star: :tada: :heart: :thumbsup:

---

## Задача 4 – Диаграмма Mermaid

```mermaid
graph TD
    A[🚀 Старт] --> B{Условие?}
    B -->|Да| C[Действие A]
    B -->|Нет| D[Действие B]
    C --> E[✅ Конец]
    D --> E
```

```mermaid
sequenceDiagram
    participant Пользователь
    participant VS Code
    participant Расширение
    Пользователь->>VS Code: Открыть Markdown превью
    VS Code->>Расширение: activate()
    Расширение->>VS Code: extendMarkdownIt()
    VS Code->>Пользователь: Отображение превью
```

---

## Таблица

| Задача | Описание | Статус |
|--------|----------|--------|
| 1 | CSS стилизация | ✅ |
| 2 | markdown-it (alert/spoiler) | ✅ |
| 3 | Интерактивный JS | ✅ |
| 4 | Emoji + Mermaid | ✅ |
