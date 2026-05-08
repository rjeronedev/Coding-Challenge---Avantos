# Journey Builder Frontend

Frontend UI for the Journey Builder coding challenge.

## Run Locally

This frontend depends on the mock API server in `../frontendchallengeserver`.

1. Start the server (terminal 1):

```bash
cd ../frontendchallengeserver
npm install
npm start
```

2. Start the frontend (terminal 2):

```bash
npm install
npm run dev -- --host
```

3. Open:

```text
http://localhost:5173/
```

## Useful Commands

```bash
npm run build
npm run lint
npm run test:run
```

## Extend With New Data Sources

Prefill source options are provider-based and live in `src/domain/prefillSources.ts`.

### Current sources

- direct dependency form fields
- transitive dependency form fields
- global data fields

### Add a new source

1. Create a provider function that returns:
   - `id`
   - `label`
   - `getGroups(context) => PickerGroup[]`
2. Ensure each returned group has:
   - `id`
   - `sourceType`
   - `sourceLabel`
   - `label`
   - `items`
3. Ensure each item has:
   - `id`
   - `label`
   - optional source metadata (`sourceFormId`, `sourceField`, `sourcePath`)
4. Register the provider in `PREFILL_DATA_SOURCES`.

No UI changes are required as long as your provider returns the same shape.

### Example skeleton

```ts
function createMyCustomSource(): PrefillDataSource {
  return {
    id: 'my-custom-source',
    label: 'My Custom Source',
    getGroups(context) {
      return [
        {
          id: 'custom:group-1',
          sourceType: 'my-custom-source',
          sourceLabel: 'My Custom Source',
          label: 'Custom Group',
          items: [
            {
              id: 'custom:item-1',
              label: 'Custom Value',
              sourcePath: 'custom.path',
            },
          ],
        },
      ]
    },
  }
}
```
"# Coding-Challenge---Avantos" 
