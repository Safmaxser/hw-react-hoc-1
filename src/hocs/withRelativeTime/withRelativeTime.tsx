import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/ru';
import { Component, type ComponentType  } from 'react';
import type { DateTimeProps } from '../../components';

export type withRelativeTimeProps = DateTimeProps;

export const withRelativeTime = <P extends withRelativeTimeProps>(WrappedComponent: ComponentType<P>) => {
  return class extends Component<P> {
    constructor(props: P) {
      super(props)
      dayjs.locale('ru');
      dayjs.extend(relativeTime); 
    }

    render() {      
      return <WrappedComponent {...(this.props as P)} date={dayjs().to(dayjs(this.props.date))} />
    }
  }
}
