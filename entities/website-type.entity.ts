import {
  Entity,
  PrimaryColumn,
  Column,
} from "typeorm";

/**
 * A website type, usually the name of the website
 *
 * https://api.igdb.com/v4/website_types
 * @see https://api-docs.igdb.com/#website-type
 */
@Entity("website_types")
export class WebsiteType {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The website type */
  @Column({ type: "varchar", nullable: true, comment: "The website type" })
  type?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
