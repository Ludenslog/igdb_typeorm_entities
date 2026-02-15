import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from "typeorm";
import { EventLogo } from "./event-logo.entity";
import { EventNetwork } from "./event-network.entity";
import { Game } from "./game.entity";
import { GameVideo } from "./game-video.entity";

/**
 * Gaming event like GamesCom, Tokyo Game Show, PAX or GSL
 *
 * https://api.igdb.com/v4/events
 * @see https://api-docs.igdb.com/#event
 */
@Entity("events")
export class Event {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The description of the event */
  @Column({ type: "varchar", nullable: true, comment: "The description of the event" })
  description?: string;

  /** End time of the event in UTC */
  @Column({ type: "bigint", nullable: true, comment: "End time of the event in UTC" })
  end_time?: number;

  /** Logo of the event. */
  @ManyToOne(() => EventLogo, { nullable: true })
  @JoinColumn({ name: "event_logo_id" })
  event_logo?: EventLogo;

  /** Urls associated with the event */
  @ManyToMany(() => EventNetwork)
  @JoinTable({ name: "events_event_networks" })
  event_networks?: EventNetwork[];

  /** Games featured in the event */
  @ManyToMany(() => Game)
  @JoinTable({ name: "events_games" })
  games?: Game[];

  /** URL to the livestream of the event. */
  @Column({ type: "varchar", nullable: true, comment: "URL to the livestream of the event." })
  live_stream_url?: string;

  /** The name of the event */
  @Column({ type: "varchar", nullable: true, comment: "The name of the event" })
  name?: string;

  /** A url-safe, unique, lower-case version of the name */
  @Column({ type: "varchar", nullable: true, comment: "A url-safe, unique, lower-case version of the name" })
  slug?: string;

  /** Start time of the event in UTC */
  @Column({ type: "bigint", nullable: true, comment: "Start time of the event in UTC" })
  start_time?: number;

  /** Timezone the event is in. */
  @Column({ type: "varchar", nullable: true, comment: "Timezone the event is in." })
  time_zone?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;

  /** Trailers featured in the event */
  @ManyToMany(() => GameVideo)
  @JoinTable({ name: "events_videos" })
  videos?: GameVideo[];
}
