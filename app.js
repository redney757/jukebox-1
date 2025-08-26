import express from "express";
import trackRouter from "#api/tracks"
import playlistsRouter from "#api/playlists"
const app = express();
export default app;

app.use(express.json())
app.use(express.urlencoded({extended : true}))

app.use("/tracks", trackRouter)
app.use("/playlists", playlistsRouter)

