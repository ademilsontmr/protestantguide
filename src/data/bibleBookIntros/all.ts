/**
 * Every book introduction, statically imported. For build-time code only (SSR, prerender, audits):
 * the browser loads one book at a time through loadBookIntro in ./index.ts.
 */
import type { BibleBookIntro } from "./types";
import genesis from "./books/genesis";
import exodus from "./books/exodus";
import leviticus from "./books/leviticus";
import numbers from "./books/numbers";
import deuteronomy from "./books/deuteronomy";
import joshua from "./books/joshua";
import judges from "./books/judges";
import ruth from "./books/ruth";
import _1Samuel from "./books/1-samuel";
import _2Samuel from "./books/2-samuel";
import _1Kings from "./books/1-kings";
import _2Kings from "./books/2-kings";
import _1Chronicles from "./books/1-chronicles";
import _2Chronicles from "./books/2-chronicles";
import ezra from "./books/ezra";
import nehemiah from "./books/nehemiah";
import esther from "./books/esther";
import job from "./books/job";
import psalms from "./books/psalms";
import proverbs from "./books/proverbs";
import ecclesiastes from "./books/ecclesiastes";
import songOfSolomon from "./books/song-of-solomon";
import isaiah from "./books/isaiah";
import jeremiah from "./books/jeremiah";
import lamentations from "./books/lamentations";
import ezekiel from "./books/ezekiel";
import daniel from "./books/daniel";
import hosea from "./books/hosea";
import joel from "./books/joel";
import amos from "./books/amos";
import obadiah from "./books/obadiah";
import jonah from "./books/jonah";
import micah from "./books/micah";
import nahum from "./books/nahum";
import habakkuk from "./books/habakkuk";
import zephaniah from "./books/zephaniah";
import haggai from "./books/haggai";
import zechariah from "./books/zechariah";
import malachi from "./books/malachi";
import matthew from "./books/matthew";
import mark from "./books/mark";
import luke from "./books/luke";
import john from "./books/john";
import acts from "./books/acts";
import romans from "./books/romans";
import _1Corinthians from "./books/1-corinthians";
import _2Corinthians from "./books/2-corinthians";
import galatians from "./books/galatians";
import ephesians from "./books/ephesians";
import philippians from "./books/philippians";
import colossians from "./books/colossians";
import _1Thessalonians from "./books/1-thessalonians";
import _2Thessalonians from "./books/2-thessalonians";
import _1Timothy from "./books/1-timothy";
import _2Timothy from "./books/2-timothy";
import titus from "./books/titus";
import philemon from "./books/philemon";
import hebrews from "./books/hebrews";
import james from "./books/james";
import _1Peter from "./books/1-peter";
import _2Peter from "./books/2-peter";
import _1John from "./books/1-john";
import _2John from "./books/2-john";
import _3John from "./books/3-john";
import jude from "./books/jude";
import revelation from "./books/revelation";

export const ALL_BOOK_INTROS: BibleBookIntro[] = [
  genesis,
  exodus,
  leviticus,
  numbers,
  deuteronomy,
  joshua,
  judges,
  ruth,
  _1Samuel,
  _2Samuel,
  _1Kings,
  _2Kings,
  _1Chronicles,
  _2Chronicles,
  ezra,
  nehemiah,
  esther,
  job,
  psalms,
  proverbs,
  ecclesiastes,
  songOfSolomon,
  isaiah,
  jeremiah,
  lamentations,
  ezekiel,
  daniel,
  hosea,
  joel,
  amos,
  obadiah,
  jonah,
  micah,
  nahum,
  habakkuk,
  zephaniah,
  haggai,
  zechariah,
  malachi,
  matthew,
  mark,
  luke,
  john,
  acts,
  romans,
  _1Corinthians,
  _2Corinthians,
  galatians,
  ephesians,
  philippians,
  colossians,
  _1Thessalonians,
  _2Thessalonians,
  _1Timothy,
  _2Timothy,
  titus,
  philemon,
  hebrews,
  james,
  _1Peter,
  _2Peter,
  _1John,
  _2John,
  _3John,
  jude,
  revelation,
];
