export function copyWithPush<T>(array: T[], ...items: T[]) {
  // utwórz nową tablicę na bazie aktualnej, dodając przekazane elementy na końcu
  return [...array, ...items];
}

export function copyWithUpdate<T extends {id: string}>(array: T[], item: T) {
  // utwórz nową tablicę na bazie aktualnej
  const newArray = [...array];

  // znajdź index aktualizowanego elementu
  const index = newArray.findIndex(i => i.id === item.id);

  // jeśli element istnieje, to podmień na nowy
  index !== -1 && newArray.splice(index, 1, item);

  // zwróć nową tablicę
  return newArray
}

export function copyWithDelete<T extends {id: string}>(array: T[], id: T['id']) {
  // utwórz nową tablicę na bazie aktualnej, usuwając element o podanym id
  return array.filter(i => i.id !== id);
}
