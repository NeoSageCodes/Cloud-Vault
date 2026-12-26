<div align="center">

# 🔐 CloudVault API

**A simple REST API for saving your notes and links**

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![JSON](https://img.shields.io/badge/Storage-JSON-F7B93E?style=for-the-badge&logo=json&logoColor=black)

</div>

---

## ✨ Features

- 📝 Create, read, update and delete vault items
- 🔍 Filter items by type (`note` or `link`)
- 📊 Count your notes and links
- ✅ Input validation middleware
- 🪵 Custom request logger
- 🧩 Routes built with `express.Router()`

## 📁 Project Structure

```text
├── server.js          # App setup and server start
├── controller.js      # Handlers, validation, file read/write
├── logger.js          # Request logger middleware
├── routes/
│   ├── home.js        # GET routes
│   └── items.js       # POST, PATCH and DELETE routes
├── database.json      # Stored items
└── logs.txt           # Request log
```

## 🚀 Getting Started

You need [Node.js](https://nodejs.org) installed.

```bash
git clone https://github.com/NeoSageCodes/Cloud-Vault.git
cd cloud_vault
npm install
node server.js
```

The server runs at **http://localhost:3000**. Start it from the project root so it can find the data and log files.

> 💡 If `database.json` does not exist, create it with `[]` inside.

## 🛣️ Endpoints

| Method | Route | Description |
|:------:|-------|-------------|
| `GET` | `/` | Check that the API is running |
| `GET` | `/items` | Get all items |
| `GET` | `/items/:id` | Get one item |
| `GET` | `/filterItems?type=note` | Get notes (`type=link` for links) |
| `GET` | `/stats` | Count notes and links |
| `POST` | `/` | Create an item |
| `PATCH` | `/items/:id` | Update an item |
| `DELETE` | `/items/:id` | Delete an item |

## 📦 Example Request

**`POST /`** with the header `Content-Type: application/json`

```json
{
  "title": "Express docs",
  "type": "link",
  "content": "https://expressjs.com"
}
```

**Response: `201 Created`**

```json
{
  "message": "Item added",
  "data": {
    "id": 7,
    "title": "Express docs",
    "type": "link",
    "content": "https://expressjs.com"
  }
}
```

## 🛡️ Validation Rules

- `title` is required when creating an item (maximum 100 characters)
- `type` must be `note` or `link` whenever a `title` is sent
- A link's `content`, when provided, must start with `http:` or `https:`

## 🚦 Status Codes

| Code | Meaning |
|:----:|---------|
| `200` | Success |
| `201` | Item created |
| `400` | Invalid input |
| `404` | Item not found, or no items match the filter |
| `500` | Server error |

## 🚧 Known Limitations

- Updating an item also adds a nested copy of it to `database.json`
- New ids can repeat after an item has been deleted
- Some partial or incomplete inputs are not validated correctly

---

<div align="center">

### ✨ Built by **NeoSageCodes** ✨

</div>
