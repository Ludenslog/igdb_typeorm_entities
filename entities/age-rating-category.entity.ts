import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { AgeRatingOrganization } from "./age-rating-organization.entity";

/**
 * The rating category from the organization
 *
 * https://api.igdb.com/v4/age_rating_categories
 * @see https://api-docs.igdb.com/#age-rating-category
 */
@Entity("age_rating_categories")
export class AgeRatingCategory {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The rating organization */
  @ManyToOne(() => AgeRatingOrganization, { nullable: true })
  @JoinColumn({ name: "organization_id" })
  organization?: AgeRatingOrganization;

  /** The rating name */
  @Column({ type: "varchar", nullable: true, comment: "The rating name" })
  rating?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
