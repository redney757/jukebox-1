import express from "express"
const router = express.Router()
export default router;
import { getTrackById, getTracks } from "#db/Queries/tracks";

router.route("/").get(async (req, res, next)=> {
    const tracks = await getTracks();
    res.send(tracks)
})
router.route("/:id").get(async (req, res, next)=> {
    const id = req.params.id
    if (Number.isNaN(Number(id))) {
        res.status(400).send()
    }
    const trackid = await getTrackById(id)
    if (!trackid) {
        return res.status(404).send("No track Found")
    }

    res.send(trackid)
})