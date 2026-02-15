import {
  Entity,
  PrimaryColumn,
  Column,
} from "typeorm";

/**
 * Average time to beat times for a game.
 *
 * https://api.igdb.com/v4/game_time_to_beats
 * @see https://api-docs.igdb.com/#game-time-to-beat
 */
@Entity("game_time_to_beats")
export class GameTimeToBeat {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Average time (in seconds) to finish the game to 100% completion. */
  @Column({ type: "int", nullable: true, comment: "Average time (in seconds) to finish the game to 100% completion." })
  completely?: number;

  /** Total number of time to beat submissions for this game */
  @Column({ type: "int", nullable: true, comment: "Total number of time to beat submissions for this game" })
  count?: number;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The ID of the game associated with the time to beat data */
  @Column({ type: "int", nullable: true, comment: "The ID of the game associated with the time to beat data" })
  game_id?: number;

  /** Average time (in seconds) to finish the game to its credits without spending notable time on extras such as side quests. */
  @Column({ type: "int", nullable: true, comment: "Average time (in seconds) to finish the game to its credits without spending notable time on extras such as side quests." })
  hastily?: number;

  /** Average time (in seconds) to finish the game while mixing in some extras such as side quests without being overly thorough. */
  @Column({ type: "int", nullable: true, comment: "Average time (in seconds) to finish the game while mixing in some extras such as side quests without being overly thorough." })
  normally?: number;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
