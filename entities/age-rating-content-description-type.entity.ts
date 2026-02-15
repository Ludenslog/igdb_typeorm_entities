import {
  Entity,
  PrimaryColumn,
  Column,
} from "typeorm";

/**
 * Age Rating Content Description Types
 *
 * https://api.igdb.com/v4/age_rating_content_description_types
 * @see https://api-docs.igdb.com/#age-rating-content-description-type
 */
@Entity("age_rating_content_description_types")
export class AgeRatingContentDescriptionType {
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
}
