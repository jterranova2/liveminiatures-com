"""One colour for the land south and east of the border, so Baja is the same place in the Statewide and SoCal views.
   The stops are California's own ground just north of the line, measured from cali/ground-socal/wide-day.webp: olive tan by the coast, green on the ranges, sand in the desert."""
import numpy as np
STOPS = [(-117.2, '#a79f6d'), (-116.85, '#93945f'), (-116.5, '#94925f'), (-116.2, '#b1a071'), (-115.9, '#c4ae81'), (-114.5, '#c9b388')]
def southern(lon, elev, sm):
    """lon and elev as arrays of one shape; the desert is sand down low, olive on the high ranges."""
    c = np.stack([np.interp(lon, [s[0] for s in STOPS], [int(s[1][i:i + 2], 16) for s in STOPS]) for i in (1, 3, 5)], -1).astype(np.float32)
    high = (sm(900, 1700, elev) * .75)[..., None]; return c + (np.array([0x7f, 0x84, 0x52], np.float32) - c) * high
