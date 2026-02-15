import {
  Entity,
  PrimaryColumn,
  Column,
} from "typeorm";

/**
 * The type that this game is
 *
 * https://api.igdb.com/v4/game_types
 * @see https://api-docs.igdb.com/#game-type
 */
@Entity("game_types")
export class GameType {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  @Column({ type: "varchar", nullable: true })
  type?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
