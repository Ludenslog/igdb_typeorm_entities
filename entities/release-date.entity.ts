import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { ReleaseDateCategoryEnum, ReleaseDateRegionEnum } from "../enums";
import { DateFormat } from "./date-format.entity";
import { Game } from "./game.entity";
import { Platform } from "./platform.entity";
import { ReleaseDateRegion } from "./release-date-region.entity";
import { ReleaseDateStatus } from "./release-date-status.entity";

/**
 * A handy endpoint that extends game release dates. Used to dig deeper into release dates, platforms and versions.
 *
 * https://api.igdb.com/v4/release_dates
 * @see https://api-docs.igdb.com/#release-date
 */
@Entity("release_dates")
export class ReleaseDate {
  @PrimaryColumn()
  id!: number;

  /** @deprecated Use date_format instead */
  @Column({ type: "int", nullable: true, comment: "Use date_format instead" })
  category?: ReleaseDateCategoryEnum | number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The date of the release */
  @Column({ type: "bigint", nullable: true, comment: "The date of the release" })
  date?: number;

  /** The format of the change date */
  @ManyToOne(() => DateFormat, { nullable: true })
  @JoinColumn({ name: "date_format_id" })
  date_format?: DateFormat;

  @ManyToOne(() => Game, { nullable: true })
  @JoinColumn({ name: "game_id" })
  game?: Game;

  /** A human readable representation of the date */
  @Column({ type: "varchar", nullable: true, comment: "A human readable representation of the date" })
  human?: string;

  /** The month as an integer starting at 1 (January) */
  @Column({ type: "int", nullable: true, comment: "The month as an integer starting at 1 (January)" })
  m?: number;

  /** The platform of the release */
  @ManyToOne(() => Platform, { nullable: true })
  @JoinColumn({ name: "platform_id" })
  platform?: Platform;

  /** @deprecated Use release_region instead */
  @Column({ type: "int", nullable: true, comment: "Use release_region instead" })
  region?: ReleaseDateRegionEnum | number;

  /** The region of the release */
  @ManyToOne(() => ReleaseDateRegion, { nullable: true })
  @JoinColumn({ name: "release_region_id" })
  release_region?: ReleaseDateRegion;

  /** The status of the release. */
  @ManyToOne(() => ReleaseDateStatus, { nullable: true })
  @JoinColumn({ name: "status_id" })
  status?: ReleaseDateStatus;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;

  /** The year in full (2018) */
  @Column({ type: "int", nullable: true, comment: "The year in full (2018)" })
  y?: number;
}
