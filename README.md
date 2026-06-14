# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Contact form to Google Sheets

The contact form sends submissions to `VITE_CONTACT_API_URL`. You can connect this to a Google Sheet using Google Apps Script.

### 1) Create a sheet

Create a Google Sheet with a tab named `Submissions` and header row:

`submittedAt | name | email | message`

### 2) Add Apps Script code

Open **Extensions → Apps Script** and replace with:

```javascript
function doPost(e) {
	var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Submissions');
	var data = JSON.parse(e.postData.contents || '{}');

	sheet.appendRow([
		data.submittedAt || new Date().toISOString(),
		data.name || '',
		data.email || '',
		data.message || ''
	]);

	return ContentService
		.createTextOutput(JSON.stringify({ success: true }))
		.setMimeType(ContentService.MimeType.JSON);
}
```

### 3) Deploy as Web App

- Click **Deploy → New deployment**
- Type: **Web app**
- Execute as: **Me**
- Who has access: **Anyone**
- Copy the deployment URL

### 4) Set env var

Create `.env` in project root:

```bash
VITE_CONTACT_API_URL=https://script.google.com/macros/s/XXXXXXXX/exec
```

Then restart dev server (`npm run dev`).
