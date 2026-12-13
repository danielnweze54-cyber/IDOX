package idox

import (
	"chain"
	"strings"
	"testing"
	"gno.land/p/nt/testutils/v0"
)

func TestDeFiLiteMultiLPAndProRataYield(cur realm, t *testing.T) {
	borrower, lp1, lp2 := testutils.TestAddress("b1"), testutils.TestAddress("lp1"), testutils.TestAddress("lp2")
	testing.IssueCoins(chain.PackageAddress("gno.land/r/edwin/idox"), chain.Coins{chain.NewCoin("ugnot", 300000)})

	testing.SetOriginCaller(borrower); testing.SetRealm(testing.NewUserRealm(borrower))
	poolID := CreateDeFiPool(cross(cur), "DAO Audit Credit", "DAO_BOUNTY", 100000, 1000)
	testing.SetOriginCaller(lp1); testing.SetRealm(testing.NewUserRealm(lp1))
	testing.SetOriginSend(chain.Coins{chain.NewCoin("ugnot", 60000)})
	FundDeFiPool(cross(cur), poolID, 60000)

	testing.SetOriginCaller(lp2); testing.SetRealm(testing.NewUserRealm(lp2))
	testing.SetOriginSend(chain.Coins{chain.NewCoin("ugnot", 100000)})
	FundDeFiPool(cross(cur), poolID, 40000)

	testing.SetOriginCaller(borrower); testing.SetRealm(testing.NewUserRealm(borrower))
	testing.SetOriginSend(chain.Coins{chain.NewCoin("ugnot", 210000)})
	RepayDeFiPool(cross(cur), poolID, 110000)

	testing.SetOriginCaller(lp1); testing.SetRealm(testing.NewUserRealm(lp1))
	if out := ClaimDeFiYield(cross(cur), poolID); out != 66000 { t.Fatalf("lp1: %d", out) }
	testing.SetOriginCaller(lp2); testing.SetRealm(testing.NewUserRealm(lp2))
	if out := ClaimDeFiYield(cross(cur), poolID); out != 44000 { t.Fatalf("lp2: %d", out) }
	if !strings.Contains(Render("json/defi"), "DAO_BOUNTY") { t.Fatal("missing json/defi") }
}
