import {
  Entity,
  PrimaryColumn,
  Column,
} from "typeorm";

/**
 * Video game themes
 *
 * https://api.igdb.com/v4/themes
 * @see https://api-docs.igdb.com/#theme
 */
@Entity("themes")
export class Theme {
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

  /** A url-safe, unique, lower-case version of the name */
  @Column({ type: "varchar", nullable: true, comment: "A url-safe, unique, lower-case version of the name" })
  slug?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;

  /** The website address (URL) of the item */
  @Column({ type: "varchar", nullable: true, comment: "The website address (URL) of the item" })
  url?: string;
}
