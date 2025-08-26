import db from "#db/client";
export async function createPlaylist({name, description}) {
  const sql = `
  INSERT INTO playlists
    (name, description)
  VALUES
    ($1, $2)
  RETURNING *
  `;
  const {
    rows: [playlist],
  } = await db.query(sql, [name, description]);
  return playlist;
}
export async function getPlaylist() {
    const SQL = `
        SELECT * FROM playlists
    `
    const { rows : playlist } = await db.query(SQL)
    return playlist
}
export async function getPlaylistById({id}) {
    const SQL = `
    SELECT * from playlists
    WHERE id = $1
    
    `
    const {rows : [playlist]} = await db.query(SQL, [id])

    return playlist
}