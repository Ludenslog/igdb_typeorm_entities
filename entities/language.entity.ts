import {
  Entity,
  PrimaryColumn,
  Column,
} from "typeorm";

/**
 * Languages that are used in the Language Support endpoint.
 *
 * https://api.igdb.com/v4/languages
 * @see https://api-docs.igdb.com/#language
 */
@Entity("languages")
export class Language {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The combination of Language code and Country code */
  @Column({ type: "varchar", nullable: true, comment: "The combination of Language code and Country code" })
  locale?: string;

  /** The English name of the Language */
  @Column({ type: "varchar", nullable: true, comment: "The English name of the Language" })
  name?: string;

  /** The Native Name of the Language */
  @Column({ type: "varchar", nullable: true, comment: "The Native Name of the Language" })
  native_name?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
