import {
  Entity,
  PrimaryColumn,
  Column,
} from "typeorm";

/**
 * The format of the game release
 *
 * https://api.igdb.com/v4/game_release_formats
 * @see https://api-docs.igdb.com/#game-release-format
 */
@Entity("game_release_formats")
export class GameReleaseFormat {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  @Column({ type: "varchar", nullable: true })
  format?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
