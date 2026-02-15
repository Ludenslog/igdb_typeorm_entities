import {
  Entity,
  PrimaryColumn,
  Column,
} from "typeorm";

/**
 * Region for game localization
 *
 * https://api.igdb.com/v4/regions
 * @see https://api-docs.igdb.com/#region
 */
@Entity("regions")
export class Region {
  @PrimaryColumn()
  id!: number;

  /** This can be either ’locale’ or ‘continent’ */
  @Column({ type: "varchar", nullable: true, comment: "This can be either ’locale’ or ‘continent’" })
  category?: string;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** This is the identifier of each region */
  @Column({ type: "varchar", nullable: true, comment: "This is the identifier of each region" })
  identifier?: string;

  @Column({ type: "varchar", nullable: true })
  name?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
