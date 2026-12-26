package com.gulibrary.app;

// Which opening clip plays today: a holiday clip near its holiday, the default one otherwise. No
// setting picks a clip, so the holiday clip stays a surprise; the "Trang trí dịp lễ" switch falls back
// to the default clip, and the "Hiệu ứng mở cửa" switch still turns every clip off (OpeningGate). No Android calls, so JUnit can pin the date windows; MainActivity
// passes the phone's local date. Each clip is cut by scripts/make-opening-video.sh.
enum OpeningClip {
    DEFAULT(R.raw.opening, R.drawable.opening_first, R.drawable.opening_last),
    HALLOWEEN(R.raw.opening_halloween, R.drawable.opening_halloween_first, R.drawable.opening_halloween_last),
    NOEL(R.raw.opening_noel, R.drawable.opening_noel_first, R.drawable.opening_noel_last),
    TET(R.raw.opening_tet, R.drawable.opening_tet_first, R.drawable.opening_tet_last);

    static final String HOLIDAY_KEY = "holiday_decor";

    /** The clip, its first frame (shown while the decoder starts) and its last (held, then faded). */
    final int video;
    final int firstFrame;
    final int lastFrame;

    OpeningClip(int video, int firstFrame, int lastFrame) {
        this.video = video;
        this.firstFrame = firstFrame;
        this.lastFrame = lastFrame;
    }

    static OpeningClip pick(int year, int month, int day, String holidaySwitch) {
        return "off".equals(holidaySwitch) ? DEFAULT : forDate(year, month, day);
    }

    /**
     * month is 1 to 12. Halloween: 24 to 31 October, the week leading up to the 31st. Noel: from the
     * day after Halloween to the end of December (Gú wanted the Christmas mood that early).
     */
    static OpeningClip forDate(int year, int month, int day) {
        if (isTet2027(year, month, day)) return TET;
        if (month == 10 && day >= 24) return HALLOWEEN;
        if (month == 11 || month == 12) return NOEL;
        return DEFAULT;
    }

    private static boolean isTet2027(int year, int month, int day) {
        if (year == 2026) return month == 12 && day == 31;
        return year == 2027 && (month == 1 || (month == 2 && day <= 20));
    }
}
