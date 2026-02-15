import {
  Entity,
  PrimaryColumn,
  Column,
} from "typeorm";
import { AgeRatingContentDescriptionCategoryEnum } from "../enums";

/**
 * DEPRECATED! Use age_rating_content_descriptions_v2 instead
 *
 * https://api.igdb.com/v4/age_rating_content_descriptions
 * @see https://api-docs.igdb.com/#age-rating-content-description
 */
@Entity("age_rating_content_descriptions")
export class AgeRatingContentDescription {
  @PrimaryColumn()
  id!: number;

  /** @deprecated */
  @Column({ type: "int", nullable: true })
  category?: AgeRatingContentDescriptionCategoryEnum | number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  @Column({ type: "varchar", nullable: true })
  description?: string;
}
