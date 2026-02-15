import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { PopularityTypePopularitySourceEnum } from "../enums";
import { ExternalGameSource } from "./external-game-source.entity";

/**
 * This describes what type of popularity primitive or popularity indicator the popularity value is.
 *
 * https://api.igdb.com/v4/popularity_types
 * @see https://api-docs.igdb.com/#popularity-type
 */
@Entity("popularity_types")
export class PopularityType {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  @ManyToOne(() => ExternalGameSource, { nullable: true })
  @JoinColumn({ name: "external_popularity_source_id" })
  external_popularity_source?: ExternalGameSource;

  @Column({ type: "varchar", nullable: true })
  name?: string;

  /** @deprecated Use external_popularity_source instead */
  @Column({ type: "int", nullable: true, comment: "Use external_popularity_source instead" })
  popularity_source?: PopularityTypePopularitySourceEnum | number;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
