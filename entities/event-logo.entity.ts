import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Event } from "./event.entity";

/**
 * Logo for the event
 *
 * https://api.igdb.com/v4/event_logos
 * @see https://api-docs.igdb.com/#event-logo
 */
@Entity("event_logos")
export class EventLogo {
  @PrimaryColumn()
  id!: number;

  @Column({ type: "boolean", nullable: true })
  alpha_channel?: boolean;

  @Column({ type: "boolean", nullable: true })
  animated?: boolean;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The event associated with this logo. */
  @ManyToOne(() => Event, { nullable: true })
  @JoinColumn({ name: "event_id" })
  event?: Event;

  /** The height of the image in pixels */
  @Column({ type: "int", nullable: true, comment: "The height of the image in pixels" })
  height?: number;

  /** The ID of the image used to construct an IGDB image link */
  @Column({ type: "varchar", nullable: true, comment: "The ID of the image used to construct an IGDB image link" })
  image_id?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;

  /** The website address (URL) of the item */
  @Column({ type: "varchar", nullable: true, comment: "The website address (URL) of the item" })
  url?: string;

  /** The width of the image in pixels */
  @Column({ type: "int", nullable: true, comment: "The width of the image in pixels" })
  width?: number;
}
