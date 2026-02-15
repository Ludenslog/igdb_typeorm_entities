import {
  Entity,
  PrimaryColumn,
  Column,
} from "typeorm";

/**
 * Sources for the external games
 *
 * https://api.igdb.com/v4/external_game_sources
 * @see https://api-docs.igdb.com/#external-game-source
 */
@Entity("external_game_sources")
export class ExternalGameSource {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  @Column({ type: "varchar", nullable: true })
  name?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
