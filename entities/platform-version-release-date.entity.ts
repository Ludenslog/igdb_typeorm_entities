import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { PlatformVersionReleaseDateCategoryEnum, PlatformVersionReleaseDateRegionEnum } from "../enums";
import { DateFormat } from "./date-format.entity";
import { PlatformVersion } from "./platform-version.entity";
import { ReleaseDateRegion } from "./release-date-region.entity";

/**
 * A handy endpoint that extends platform release dates. Used to dig deeper into release dates, platforms and versions.
 *
 * https://api.igdb.com/v4/platform_version_release_dates
 * @see https://api-docs.igdb.com/#platform-version-release-date
 */
@Entity("platform_version_release_dates")
export class PlatformVersionReleaseDate {
  @PrimaryColumn()
  id!: number;

  /** @deprecated Use date_format instead */
  @Column({ type: "int", nullable: true, comment: "Use date_format instead" })
  category?: PlatformVersionReleaseDateCategoryEnum | number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The release date */
  @Column({ type: "bigint", nullable: true, comment: "The release date" })
  date?: number;

  /** The format of the change date */
  @ManyToOne(() => DateFormat, { nullable: true })
  @JoinColumn({ name: "date_format_id" })
  date_format?: DateFormat;

  /** A human readable version of the release date */
  @Column({ type: "varchar", nullable: true, comment: "A human readable version of the release date" })
  human?: string;

  /** The month as an integer starting at 1 (January) */
  @Column({ type: "int", nullable: true, comment: "The month as an integer starting at 1 (January)" })
  m?: number;

  /** The platform this release date is for */
  @ManyToOne(() => PlatformVersion, { nullable: true })
  @JoinColumn({ name: "platform_version_id" })
  platform_version?: PlatformVersion;

  /** @deprecated Use release_region instead */
  @Column({ type: "int", nullable: true, comment: "Use release_region instead" })
  region?: PlatformVersionReleaseDateRegionEnum | number;

  /** The region of the release */
  @ManyToOne(() => ReleaseDateRegion, { nullable: true })
  @JoinColumn({ name: "release_region_id" })
  release_region?: ReleaseDateRegion;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;

  /** The year in full (2018) */
  @Column({ type: "int", nullable: true, comment: "The year in full (2018)" })
  y?: number;
}
