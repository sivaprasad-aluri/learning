import express, {
  type Application,
  type Request,
  type Response,
} from "express";

const app: Application = express();

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("<h1>Hello From express js</h1>");
});

app.get("/users", (req: Request, res: Response) => {
  const users = ["user1", "user2"];

  const listUsers = users.map((v, i) => {
    return `<li> ${v} </li>`;
  });

  res.send(`<ul>${listUsers}</ul>`);
});

export default app;
