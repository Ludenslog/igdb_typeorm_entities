import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Event } from "./event.entity";
import { NetworkType } from "./network-type.entity";

/**
 * Urls related to the event like twitter, facebook and youtube
 *
 * https://api.igdb.com/v4/event_networks
 * @see https://api-docs.igdb.com/#event-network
 */
@Entity("event_networks")
export class EventNetwork {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The event associated with this URL. */
  @ManyToOne(() => Event, { nullable: true })
  @JoinColumn({ name: "event_id" })
  event?: Event;

  /** Network type */
  @ManyToOne(() => NetworkType, { nullable: true })
  @JoinColumn({ name: "network_type_id" })
  network_type?: NetworkType;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;

  /** The website address (URL) of the item */
  @Column({ type: "varchar", nullable: true, comment: "The website address (URL) of the item" })
  url?: string;
}
