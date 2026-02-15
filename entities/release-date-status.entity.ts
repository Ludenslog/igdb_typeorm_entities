import {
  Entity,
  PrimaryColumn,
  Column,
} from "typeorm";

/**
 * An endpoint to provide definition of all of the current release date statuses.
 *
 * https://api.igdb.com/v4/release_date_statuses
 * @see https://api-docs.igdb.com/#release-date-status
 */
@Entity("release_date_statuses")
export class ReleaseDateStatus {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The description of the release date status. */
  @Column({ type: "varchar", nullable: true, comment: "The description of the release date status." })
  description?: string;

  /** The name of the release date status. */
  @Column({ type: "varchar", nullable: true, comment: "The name of the release date status." })
  name?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
