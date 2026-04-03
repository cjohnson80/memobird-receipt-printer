# Memobird Receipt Printer 🖨️

A modern Web Dashboard to send print jobs to your Memobird thermal printer. Built with Next.js 15, Tailwind CSS, and `memobirdsdk`.

## Features

- 🖥️ **Modern Web Interface**: Easy to use from any device.
- 🔐 **Secure Credential Handling**: Credentials can be input directly or loaded from environment variables (local storage is used for convenience in the browser).
- 📝 **Plain Text Printing**: Print lists, notes, or custom receipts instantly.
- ⚡ **Real-time Status**: Visual feedback for print job success or failure.

## Getting Started

### Prerequisites

1.  **Memobird Device**: Any Memobird printer (G1, G2, G3, etc.)
2.  **Access Key (AK)**: Register at [open.memobird.cn](http://open.memobird.cn) to get your developer API key.
3.  **Device ID**: Double-click the button on your Memobird to print a diagnostic page containing your ID.
4.  **User ID**: Bind your user to the device via the developer portal or the SDK's `bindUser` method.

### Installation

```bash
git clone https://github.com/cjohnson80/memobird-receipt-printer.git
cd memobird-receipt-printer
npm install
```

### Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS 4
- **Language**: TypeScript
- **SDK**: `memobirdsdk`

## License

ISC
