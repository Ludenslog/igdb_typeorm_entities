import {
  Entity,
  PrimaryColumn,
  Column,
} from "typeorm";

/**
 * Language Support Types contains the identifiers for the support types that Language Support uses.
 *
 * https://api.igdb.com/v4/language_support_types
 * @see https://api-docs.igdb.com/#language-support-type
 */
@Entity("language_support_types")
export class LanguageSupportType {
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
