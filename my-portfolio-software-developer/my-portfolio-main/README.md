# Resume - Free Next.js Resume Website Template
#### Preview

 - [Demo](https://themewagon.github.io/Resume-Nextjs/)

#### Download
 - [Download from ThemeWagon](https://themewagon.com/themes/resume-nextjs/)


## Getting Started

Clone from GitHub 
```bash
git clone https://github.com/themewagon/Resume-Nextjs.git
```

Install dependencies:
```bash
npm install
```

Run development server:
```bash
npm run dev
```

## Contact message storage

Contact form submissions are saved in a local SQLite database at
`data/contact-messages.sqlite`. The database and its journal files are ignored
by Git. To use another location, set `DATABASE_PATH` to an absolute file path
before starting the server.

The database is created automatically the first time a valid message is
submitted. For production hosting, use a persistent disk for this file; local
SQLite storage is not suitable for serverless deployments with ephemeral
filesystems. Messages are only saved server-side and are not exposed through a
public read endpoint.

Build for production:
```bash
npm run build
```

## Author

Design and code are written by the getnextjstemplates design & development team.  


## License

 - Design and Code is Copyright &copy; [getnextjstemplates](https://getnextjstemplates.com/)
 - Licensed under [MIT]
 - Distributed by [ThemeWagon](https://themewagon.com)





