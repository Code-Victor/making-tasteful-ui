import { createLibrary } from "@openuidev/react-lang";
import {
  ANSWER_GROUPS,
  FilmCardDef,
  type FilmCardProps,
  FilmListDef,
  type FilmListProps,
  NoteDef,
  type NoteProps,
  RowDef,
  type RowProps,
  ScreenDef,
  type ScreenProps,
  SectionDef,
  type SectionProps,
  TextDef,
  type TextProps,
  WeatherHoursDef,
  type WeatherHoursProps,
  WeatherNowDef,
  type WeatherNowProps,
  WeatherWeekDef,
  type WeatherWeekProps,
} from "./answer-schema";
import { withView } from "./attach";
import {
  FilmCard as FilmCardView,
  FilmList as FilmListView,
} from "./parts/film";
import {
  Note as NoteView,
  Row as RowView,
  Screen as ScreenView,
  Section as SectionView,
  Text as TextView,
} from "./parts/shell";
import {
  WeatherHours as WeatherHoursView,
  WeatherNow as WeatherNowView,
  WeatherWeek as WeatherWeekView,
} from "./parts/weather";

/**
 * The library is the argument.
 *
 * A model generating raw markup can produce anything, which in practice means
 * it produces the average of everything it has seen. A model generating
 * OpenUI Lang against this file can only produce arrangements of components
 * somebody with taste already shipped. It picks the composition; it does not
 * get a vote on the radius, the easing, or the type scale.
 *
 * Schemas live in `answer-schema.ts`. This file is only the wiring.
 */
export const answerLibrary = createLibrary({
  componentGroups: ANSWER_GROUPS,
  components: [
    withView<ScreenProps>(ScreenDef, ({ props, renderNode }) => (
      <ScreenView>{renderNode(props.children)}</ScreenView>
    )),
    withView<RowProps>(RowDef, ({ props, renderNode }) => (
      <RowView>{renderNode(props.children)}</RowView>
    )),
    withView<SectionProps>(SectionDef, ({ props, renderNode }) => (
      <SectionView subtitle={props.subtitle} title={props.title}>
        {renderNode(props.children)}
      </SectionView>
    )),
    withView<TextProps>(TextDef, ({ props }) => (
      <TextView text={props.text} tone={props.tone} />
    )),
    withView<NoteProps>(NoteDef, ({ props }) => (
      <NoteView text={props.text} variant={props.variant} />
    )),
    withView<FilmCardProps>(FilmCardDef, ({ props }) => (
      <FilmCardView film={props.film} note={props.note} />
    )),
    withView<FilmListProps>(FilmListDef, ({ props }) => (
      <FilmListView films={props.films} title={props.title} />
    )),
    withView<WeatherNowProps>(WeatherNowDef, ({ props }) => (
      <WeatherNowView report={props.report} />
    )),
    withView<WeatherWeekProps>(WeatherWeekDef, ({ props }) => (
      <WeatherWeekView days={props.days} />
    )),
    withView<WeatherHoursProps>(WeatherHoursDef, ({ props }) => (
      <WeatherHoursView label={props.label} temps={props.temps} />
    )),
  ],
  root: "Screen",
});
