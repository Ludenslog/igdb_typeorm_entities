import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from "typeorm";
import { AgeRatingCategoryEnum, AgeRatingRatingEnum } from "../enums";
import { AgeRatingContentDescription } from "./age-rating-content-description.entity";
import { AgeRatingOrganization } from "./age-rating-organization.entity";
import { AgeRatingCategory } from "./age-rating-category.entity";
import { AgeRatingContentDescriptionV2 } from "./age-rating-content-description-v2.entity";

/**
 * Age Rating according to various rating organisations
 *
 * https://api.igdb.com/v4/age_ratings
 * @see https://api-docs.igdb.com/#age-rating
 */
@Entity("age_ratings")
export class AgeRating {
  @PrimaryColumn()
  id!: number;

  /** @deprecated Use organization instead */
  @Column({ type: "int", nullable: true, comment: "Use organization instead" })
  category?: AgeRatingCategoryEnum | number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  @ManyToMany(() => AgeRatingContentDescription)
  @JoinTable({ name: "age_ratings_content_descriptions" })
  content_descriptions?: AgeRatingContentDescription[];

  /** The organization that has issued a specific rating */
  @ManyToOne(() => AgeRatingOrganization, { nullable: true })
  @JoinColumn({ name: "organization_id" })
  organization?: AgeRatingOrganization;

  /** @deprecated Use rating_category instead */
  @Column({ type: "int", nullable: true, comment: "Use rating_category instead" })
  rating?: AgeRatingRatingEnum | number;

  /** The category of a rating */
  @ManyToOne(() => AgeRatingCategory, { nullable: true })
  @JoinColumn({ name: "rating_category_id" })
  rating_category?: AgeRatingCategory;

  /** The rating content descriptions */
  @ManyToMany(() => AgeRatingContentDescriptionV2)
  @JoinTable({ name: "age_ratings_rating_content_descriptions" })
  rating_content_descriptions?: AgeRatingContentDescriptionV2[];

  /** The url for  the image of a age rating */
  @Column({ type: "varchar", nullable: true, comment: "The url for  the image of a age rating" })
  rating_cover_url?: string;

  /** A free text motivating a rating */
  @Column({ type: "varchar", nullable: true, comment: "A free text motivating a rating" })
  synopsis?: string;
}
