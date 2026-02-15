import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { AgeRatingContentDescriptionType } from "./age-rating-content-description-type.entity";
import { AgeRatingOrganization } from "./age-rating-organization.entity";

/**
 * Age Rating Content Descriptions
 *
 * https://api.igdb.com/v4/age_rating_content_descriptions_v2
 * @see https://api-docs.igdb.com/#age-rating-content-description-v2
 */
@Entity("age_rating_content_descriptions_v2")
export class AgeRatingContentDescriptionV2 {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  @Column({ type: "varchar", nullable: true })
  description?: string;

  /** The age rating content description type */
  @ManyToOne(() => AgeRatingContentDescriptionType, { nullable: true })
  @JoinColumn({ name: "description_type_id" })
  description_type?: AgeRatingContentDescriptionType;

  /** The rating organization */
  @ManyToOne(() => AgeRatingOrganization, { nullable: true })
  @JoinColumn({ name: "organization_id" })
  organization?: AgeRatingOrganization;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
