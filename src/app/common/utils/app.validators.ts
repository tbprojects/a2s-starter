import { SchemaPath, validate, validateHttp } from '@angular/forms/signals';

export const titleCase = (path: SchemaPath<string>, options?: { message?: string }) => {
  validate(path, ({value}) => {
    const val = value();
    if (!val) {
      return null;
    }

    return /^[A-Z]/.test(val)
      ? null
      : {kind: 'titleCase', message: options?.message || 'Wartość musi zaczynać się wielką literą'};
  });
};

export const forbiddenName = (path: SchemaPath<string>, options?: { message?: string }) => {
  validateHttp(path, {
    request: ({value}) => {
      const val = value();

      return !val
        ? undefined
        : {url: '/api/forbidden-names', params: {name: val}}
    },
    onSuccess: (response: Array<{ id: string; name: string }>) => {
      return response.length === 0
        ? null
        : {kind: 'forbiddenName', message: options?.message || 'Podana wartość jest zabroniona'};
    },
    onError: () => ({kind: 'networkError', message: 'Nie można zweryfikować wartości'}),
  });
};
