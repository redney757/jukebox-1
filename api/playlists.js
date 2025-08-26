import { createPlaylistTrack } from "#db/Queries/play-track";
import { createPlaylist, getPlaylistById, getPlaylist } from "#db/Queries/playlists";
import { createTrack, getTrackById, getTracks } from "#db/Queries/tracks";
import express, { request } from "express"
const router = express.Router()
export default router;


router.route("/").get(async (req, res, next)=> {
    const playlist = await getPlaylist()
    return res.send(playlist)
})
router.route("/").post(async (req, res, next)=> {
    if (!req.body) {
        return res.status(400).send("request must contain a body")
    }
    
    const parameters = {name : req.body.name, description : req.body.description}
    if (!parameters.name || !parameters.description) {
        return res.status(400).send()
    }

    const newPlaylist = await createPlaylist(parameters)
    return res.status(201).send(newPlaylist)
})

router.route("/:id").get(async (req, res, next)=>{
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).send("Invalid playlist id");
        }
        const playlist = await getPlaylistById({id});
        if (!playlist) {
            return res.status(404).send("Playlist Not Found")
        }
        return res.send(playlist);
        
})
router.route("/:id/tracks").get(async (req, res)=> {
   
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
            return res.status(400).send("Invalid playlist id");
        }
    const playlist = await getPlaylistById({id});
        if (!playlist) {
            return res.status(404).send("Playlist Not Found")
        }
    
    const allTracks = await getTracks()
    return res.send(allTracks)
})
router.route("/:id/tracks").post(async (req, res) => {
    if (!req.body) {
        return res.status(400).send("Request must have a body");
    }

    const { trackId } = req.body;
    if (!trackId || isNaN(trackId)) {
        return res.status(400).send("Request body requires: trackId");
    }

    const playlistId = parseInt(req.params.id);
    if (isNaN(playlistId)) {
        return res.status(400).send("Invalid playlist id");
    }

    const playlist = await getPlaylistById({ id: playlistId });
    if (!playlist) {
        return res.status(404).send("Playlist Not Found");
    }

    const track = await getTrackById(trackId);
    if (!track) {
        return res.status(400).send("Track does not exist");
    }
   
   try {
  const playlistTrack = await createPlaylistTrack(playlistId, trackId);
  return res.status(201).send(playlistTrack);
} catch (err) {
  if (err && (err.code === "23505" || /unique/i.test(String(err.message)))) { //had to do a lot of googling on this one
    return res.status(400).send("Track is already in playlist");
  }
  return res.status(500).send("Internal Server Error");
}
});