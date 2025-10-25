import { DateTimePretty } from '..';
import type { VideoItemModel } from '../../models';

export type VideoProps = VideoItemModel;

export function Video({ url, date }: VideoProps) {
  return (
    <div className="video">
      <iframe src={url} allow="autoplay; encrypted-media" allowFullScreen></iframe>
      <DateTimePretty date={date} />
    </div>
  );
}
