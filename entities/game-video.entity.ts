import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Game } from "./game.entity";

/**
 * A video associated with a game
 *
 * https://api.igdb.com/v4/game_videos
 * @see https://api-docs.igdb.com/#game-video
 */
@Entity("game_videos")
export class GameVideo {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** The game this video is associated with */
  @ManyToOne(() => Game, { nullable: true })
  @JoinColumn({ name: "game_id" })
  game?: Game;

  /** The name of the video */
  @Column({ type: "varchar", nullable: true, comment: "The name of the video" })
  name?: string;

  /** The external ID of the video (YouTube Links) */
  @Column({ type: "varchar", nullable: true, comment: "The external ID of the video (YouTube Links)" })
  video_id?: string;
}
