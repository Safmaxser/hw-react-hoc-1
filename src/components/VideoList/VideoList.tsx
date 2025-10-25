import { Video } from '..';
import type { VideoItemModel } from '../../models';

export type VideoListProps = {
  list: VideoItemModel[]
}

export function VideoList({ list }: VideoListProps) {
  return (
    list.map(item => (
      <Video key={item.id} {...item} />
    ))
  );
}
