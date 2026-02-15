import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { PopularityPrimitivePopularitySourceEnum } from "../enums";
import { ExternalGameSource } from "./external-game-source.entity";
import { PopularityType } from "./popularity-type.entity";

/**
 * Popularity Primitives, this endpoint lists available primitives with their source and popularity type.
 *
 * https://api.igdb.com/v4/popularity_primitives
 * @see https://api-docs.igdb.com/#popularity-primitive
 */
@Entity("popularity_primitives")
export class PopularityPrimitive {
  @PrimaryColumn()
  id!: number;

  @Column({ type: "bigint", nullable: true })
  calculated_at?: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  @ManyToOne(() => ExternalGameSource, { nullable: true })
  @JoinColumn({ name: "external_popularity_source_id" })
  external_popularity_source?: ExternalGameSource;

  @Column({ type: "int", nullable: true })
  game_id?: number;

  /** @deprecated Use external_popularity_source instead */
  @Column({ type: "int", nullable: true, comment: "Use external_popularity_source instead" })
  popularity_source?: PopularityPrimitivePopularitySourceEnum | number;

  @ManyToOne(() => PopularityType, { nullable: true })
  @JoinColumn({ name: "popularity_type_id" })
  popularity_type?: PopularityType;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;

  @Column({ type: "decimal", precision: 10, scale: 2, nullable: true })
  value?: number;
}
