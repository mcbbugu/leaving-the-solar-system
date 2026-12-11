"""LS-U001 reproducible scale checks; standard library, SI units.
Inputs: JPL SSD astrodynamic parameters, NASA Voyager 1 (2024 snapshot),
NASA Sun Facts. This is not an ephemeris or a mission simulation.
"""
from math import sqrt, isclose

AU = 149_597_870_700.0  # m
C = 299_792_458.0  # m/s
Y = 365.25 * 86400  # s (Julian year)
MU = 1.32712440041279419e20  # m^3/s^2
V = 17_000.0  # m/s, illustrative constant radial speed

def escape(r_au):
    return sqrt(2 * MU / (r_au * AU))

def energy(r_au, v):
    return v*v/2 - MU/(r_au*AU)

for r in (1, 120, 2000, 5000, 10000, 100000):
    s = r*AU/C
    print(f'{r:>6} AU: light {s/60:.3f} min, {s/3600:.3f} h, {s/86400:.3f} d, {s/Y:.5f} y')
print(f'120→100000 AU at 17 km/s radial constant: {(100000-120)*AU/V/Y:.2f} years')
print(f'4.24 ly at 17 km/s constant: {4.24*C/V:.2f} years (distance from fixed origin, not trajectory)')
print(f'17 km/s = {V*Y/AU:.4f} AU/year')
for r in (1, 120, 150):
    print(f'escape speed at {r} AU: {escape(r)/1000:.5f} km/s')
assert isclose(escape(1)/1000, 42.1, rel_tol=.002)
assert isclose(escape(120)/1000, 3.85, rel_tol=.002)
assert energy(1, 43_000) > 0
assert energy(150, sqrt(MU/(150*AU))) < 0
assert isclose(energy(120, escape(120)), 0, abs_tol=1e-7)
assert isclose(120*AU/C/3600, 16.6, rel_tol=.005)
assert isclose(100_000*AU/C/Y, 1.58, rel_tol=.005)
print('PASS: SI dimensional construction, scale checks, counterexample energy signs and threshold.')
