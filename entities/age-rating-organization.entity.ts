import {
  Entity,
  PrimaryColumn,
  Column,
} from "typeorm";

/**
 * Age Rating according to various rating organisations
 *
 * https://api.igdb.com/v4/age_rating_organizations
 * @see https://api-docs.igdb.com/#age-rating-organization
 */
@Entity("age_rating_organizations")
export class AgeRatingOrganization {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The title of an age rating organization */
  @Column({ type: "varchar", nullable: true, comment: "The title of an age rating organization" })
  name?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
